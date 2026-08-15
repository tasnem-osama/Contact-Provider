import * as XLSX from 'xlsx';

function ExcelDownload({ contacts }) {
  const handleDownload = () => {
    const worksheet = XLSX.utils.json_to_sheet(contacts);

    const workbook = XLSX.utils.book_new();

    XLSX.utils.book_append_sheet(
      workbook,
      worksheet,
      'Contacts'
    );

    XLSX.writeFile(
      workbook,
      'contacts-updated.xlsx'
    );
  };

  return (
    <button
      className="download-btn"
      onClick={handleDownload}
      disabled={contacts.length === 0}
    >
      ↓ Download Excel
    </button>
  );
}

export default ExcelDownload;