import React, { Component } from 'react';
import { Row, Col, Container } from 'react-bootstrap';
import axios from 'axios';
import swal from 'sweetalert';
import { API_URL } from './utils/constants';
import NavbarComp from './components/NavbarComp';
import ListCategory from './components/ListCategory';
import Menus from './components/Menus';
import Hasil from './components/Hasil';

export default class App extends Component {
  constructor(props) {
    super(props);

    this.state = {
      menus: [],
      categoriYangDipilih: '',
      keranjang: []
    };
  }

  // Mengambil data produk dari API saat komponen di-mount
  componentDidMount() {
    axios
      .get(API_URL + 'product?category.nama=' + this.state.categoriYangDipilih)
      .then((res) => {
        const menus = res.data;
        this.setState({ menus });
      })
      .catch((error) => {
        console.log('Error yaa ', error);
      });
  }

  // Mengambil produk berdasarkan kategori
  changeCategory = (value) => {
    this.setState({
      categoriYangDipilih: value,
      menus: [],
    });

    axios
      .get(API_URL + 'product?category.nama=' + value)
      .then((res) => {
        const menus = res.data;
        this.setState({ menus });
      })
      .catch((error) => {
        console.log('Error yaa ', error);
      });
  };

  // Menambahkan produk ke keranjang
  masukkeranjang = (value) => {
    axios.get(API_URL + 'keranjang?product.id=' + value.id)
      .then(res => {
        // Jika produk sudah ada di keranjang, update jumlahnya
        if (res.data.length > 0) {
          const keranjang = res.data[0];
          const newJumlah = keranjang.jumlah + 1;
          const newTotalHarga = keranjang.total_harga + value.harga;

          axios.put(API_URL + 'keranjang/' + keranjang.id, {
            jumlah: newJumlah,
            total_harga: newTotalHarga,
            product: value
          })
            .then(() => {
              swal({
                title: 'Sukses Masuk Keranjang!',
                text: 'Berhasil menambahkan ' + value.nama,
                icon: 'success',
                timer: 1500,
              });
              // Fetch ulang data keranjang
              this.getKeranjangData();
            })
            .catch(error => {
              console.log("Error Put", error);
            });
        } else {
          // Jika produk belum ada, tambahkan sebagai item baru
          const keranjang = {
            jumlah: 1,
            total_harga: value.harga,
            product: value
          };
          axios.post(API_URL + 'keranjang', keranjang)
            .then(() => {
              swal({
                title: 'Sukses Masuk Keranjang!',
                text: 'Berhasil menambahkan ' + value.nama,
                icon: 'success',
                timer: 1500,
              });
              this.getKeranjangData();
            })
            .catch(error => {
              console.log("Error Post", error);
            });
        }
      });
  };

  // Mendapatkan data keranjang dari server
  getKeranjangData = () => {
    axios
      .get(API_URL + "keranjang")
      .then((res) => {
        const keranjang = res.data;
        this.setState({ keranjang });
      })
      .catch((error) => {
        console.log("Error yaa ", error);
      });
  };

  // Hapus item dari keranjang
  onDelete = (id) => {
    axios.delete(API_URL + 'keranjang/' + id)
      .then(() => {
        swal({
          title: 'Berhasil Dihapus!',
          text: 'Produk berhasil dihapus dari keranjang',
          icon: 'success',
          timer: 1500,
        });
        this.getKeranjangData();
      })
      .catch(error => {
        console.log("Error Delete", error);
      });
  };

  // Memproses pembayaran
  onBayar = (metode) => {
    // Logika untuk proses pembayaran
    console.log("Pembayaran dengan metode:", metode);
    // Kosongkan keranjang setelah pembayaran berhasil
    this.state.keranjang.forEach(item => {
      this.onDelete(item.id);
    });
  };

  render() {
    const { menus, categoriYangDipilih, keranjang } = this.state;
    return (
      <div className="bg-light" style={{ minHeight: "100vh" }}>
        <NavbarComp />
        <div className="mt-3">
          <Container fluid>
            <Row>
              {/* Kolom untuk Kategori */}
              <ListCategory
                changeCategory={this.changeCategory}
                categoriYangDipilih={categoriYangDipilih}
              />
              {/* Kolom untuk Produk */}
              <Col md={7}>
                <h4>
                  <strong>Daftar Produk</strong>
                </h4>
                <hr />
                <Row className="overflow-auto menu-wrapper">
                  {menus &&
                    menus.map((menu) => (
                      <Menus
                        key={menu.id}
                        menu={menu}
                        masukkeranjang={this.masukkeranjang}
                      />
                    ))}
                </Row>
              </Col>
              {/* Kolom untuk Hasil/Keranjang */}
              <Hasil 
                keranjang={keranjang} 
                onDelete={this.onDelete}
                onBayar={this.onBayar}
              />
            </Row>
          </Container>
        </div>
      </div>
    );
  }
}
