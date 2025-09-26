import React from "react";
import { Col, Card, Button } from "react-bootstrap";
import { NumberWithCommas } from "../utils/util";

const Menus = ({ menu, masukkeranjang }) => {
  const stokHabis = menu?.stok <= 0;

  return (
    <Col md={4} xs={6} className="mb-4">
      <Card className="shadow" style={{ width: "14em", cursor: "pointer" }}>
        <Card.Img
  variant="top"
  src={`/images/${menu?.gambar}`}
  onError={(e) => {
    console.log("Gambar tidak ditemukan:", e.target.src);
    e.target.onerror = null;
    e.target.src = "/images/menu.png"; // fallback
  }}
  style={{ height: "150px", objectFit: "cover" }}
  onClick={() => !stokHabis && masukkeranjang(menu)}
/>
        <Card.Body>
          <Card.Title>
            {menu?.nama} ({menu?.kode})
          </Card.Title>
          <Card.Text>Rp. {NumberWithCommas(menu?.harga)}</Card.Text>
          <Card.Text>
            <small className={stokHabis ? "text-danger" : "text-success"}>
              Stok: {menu?.stok}
            </small>
          </Card.Text>

          {/* Button tambah */}
          <Button
            variant={stokHabis ? "secondary" : "primary"}
            size="sm"
            onClick={() => masukkeranjang(menu)}
            disabled={stokHabis}
          >
            {stokHabis ? "Stok Habis" : "Tambah ke Keranjang"}
          </Button>
        </Card.Body>
      </Card>
    </Col>
  );
};

export default Menus;