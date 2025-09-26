export const NumberWithCommas = (x) => {
    // Tambahkan pengecekan di sini
    if (x === undefined || x === null) {
        return 'N/A'; // Atau kembalikan nilai default lain
    }
    return x.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ".");
}