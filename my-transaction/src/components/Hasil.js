import React, { useState } from 'react';
import { Col, Button, Form, Modal } from 'react-bootstrap';

const Hasil = ({ keranjang = [], onDelete, onBayar }) => {
  const [metode, setMetode] = useState("Cash");
  const [showModal, setShowModal] = useState(false);   // modal QRIS/Transfer
  const [showStruk, setShowStruk] = useState(false);   // modal struk
  const [lastTransaksi, setLastTransaksi] = useState(null);

  const totalHarga = keranjang.reduce((total, item) => {
    return total + (item?.total_harga || 0);
  }, 0);

  const handleBayarClick = () => {
    if (metode === "Cash") {
      handleConfirmBayar();
    } else {
      setShowModal(true); // tampilkan modal QRIS/Transfer
    }
  };

  const handleConfirmBayar = () => {
    const transaksi = {
      tanggal: new Date().toLocaleString(),
      total: totalHarga,
      metode,
      items: keranjang
    };

    onBayar(metode);              // panggil function dari App.js
    setLastTransaksi(transaksi);  // simpan transaksi terakhir
    setShowStruk(true);           // tampilkan struk
    setShowModal(false);          // tutup modal QRIS/Transfer kalau ada
  };

  return (
    <Col md={3}>
      <h5><strong>Hasil</strong></h5>
      <hr />

      {/* List isi keranjang */}
      {keranjang.length > 0 ? (
        keranjang.map((item) => (
          <div key={item?.id} className="mb-3 p-2 border rounded">
            <div><strong>{item?.product?.nama}</strong></div>
            <div>Jumlah: {item?.jumlah}</div>
            <div>Harga: Rp. {item?.total_harga}</div>
            <Button 
              variant="danger" 
              size="sm" 
              onClick={() => onDelete(item?.id, item.product)}
            >
              Hapus
            </Button>
          </div>
        ))
      ) : (
        <div>Keranjang kosong</div>
      )}

      <hr />
      <strong>Total: Rp. {totalHarga}</strong>

      {/* Pilihan metode pembayaran + tombol bayar */}
      {keranjang.length > 0 && (
        <>
          <Form.Group className="mt-3">
            <Form.Label>Metode Pembayaran</Form.Label>
            <Form.Select value={metode} onChange={(e) => setMetode(e.target.value)}>
              <option value="Cash">Cash</option>
              <option value="Transfer">Transfer</option>
              <option value="QRIS">QRIS</option>
            </Form.Select>
          </Form.Group>

          <Button 
            className="mt-3 w-100" 
            variant="success" 
            onClick={handleBayarClick}
          >
            Bayar
          </Button>
        </>
      )}

      {/* Modal untuk QRIS / Transfer */}
      <Modal show={showModal} onHide={() => setShowModal(false)} centered>
        <Modal.Header closeButton>
          <Modal.Title>Pembayaran {metode}</Modal.Title>
        </Modal.Header>
        <Modal.Body className="text-center">
          {metode === "QRIS" && (
            <>
              <p>Scan barcode QRIS berikut untuk melakukan pembayaran:</p>
              <img 
                src="/images/frame.png" 
                alt="QRIS Barcode" 
                style={{ maxWidth: "200px" }} 
              />
            </>
          )}

          {metode === "Transfer" && (
            <>
              <p>Silakan transfer ke rekening berikut:</p>
              <h5><strong>Bank BCA</strong></h5>
              <p>No. Rekening: <strong>1234567890</strong></p>
              <p>Atas Nama: <strong>PT Contoh Usaha</strong></p>
            </>
          )}
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={() => setShowModal(false)}>
            Batal
          </Button>
          <Button variant="success" onClick={handleConfirmBayar}>
            Konfirmasi Bayar
          </Button>
        </Modal.Footer>
      </Modal>

      {/* Modal Struk Pembayaran */}
      <Modal show={showStruk} onHide={() => setShowStruk(false)} centered>
        <Modal.Header closeButton>
          <Modal.Title>Struk Pembayaran</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          {lastTransaksi && (
            <>
              <p><strong>Tanggal:</strong> {lastTransaksi.tanggal}</p>
              <p><strong>Metode:</strong> {lastTransaksi.metode}</p>
              <hr />
              {lastTransaksi.items.map((item) => (
                <div key={item.id} className="d-flex justify-content-between">
                  <span>{item.product?.nama} x {item.jumlah}</span>
                  <span>Rp. {item.total_harga}</span>
                </div>
              ))}
              <hr />
              <h5>Total: Rp. {lastTransaksi.total}</h5>
            </>
          )}
        </Modal.Body>
        <Modal.Footer>
          <Button variant="success" onClick={() => setShowStruk(false)}>
            Selesai
          </Button>
        </Modal.Footer>
      </Modal>
    </Col>
  );
};

export default Hasil;
