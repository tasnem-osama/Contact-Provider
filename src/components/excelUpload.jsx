import * as XLSX from 'xlsx';

function ExcelUpload({ setContacts }) {

  const handleFileUpload = (event) => {
    const file = event.target.files[0];

    // No file selected
    if (!file) {
      return;
    }

    // Check file type
    const fileName = file.name.toLowerCase();

    if (
      !fileName.endsWith('.xlsx') &&
      !fileName.endsWith('.xls')
    ) {
      alert('Please upload an Excel file (.xlsx or .xls).');

      event.target.value = '';

      return;
    }

    const reader = new FileReader();

    reader.onload = (e) => {
      const data = e.target.result;

      const workbook = XLSX.read(data, {
        type: 'array',
      });

      const worksheet =
        workbook.Sheets[workbook.SheetNames[0]];

      const jsonData =
        XLSX.utils.sheet_to_json(worksheet);

      // Check if the Excel file is empty
      if (jsonData.length === 0) {
        alert('The Excel file is empty.');

        event.target.value = '';

        return;
      }

      // Check that Name and Phone columns exist
      const firstRow = jsonData[0];

      const hasName =
        Object.prototype.hasOwnProperty.call(
          firstRow,
          'Name'
        );

      const hasPhone =
        Object.prototype.hasOwnProperty.call(
          firstRow,
          'Phone'
        );

      if (!hasName || !hasPhone) {
        alert(
          'Excel file must contain Name and Phone columns.'
        );

        event.target.value = '';

        return;
      }

      // Everything is valid
      setContacts(jsonData);

      alert(
        `${jsonData.length} contacts uploaded successfully.`
      );

      event.target.value = '';
    };

    reader.readAsArrayBuffer(file);
  };

  return (
    <div className="upload-section">

      <div className="upload-header">

        <h2>
          Import Contacts
        </h2>

        <p>
          Upload an Excel file containing names
          and phone numbers.
        </p>

      </div>

      <label
        htmlFor="excel-upload"
        className="upload-box"
      >

        <div className="upload-icon">
          ↑
        </div>

        <div className="upload-content">

          <strong>
            Click to upload Excel file
          </strong>

          <span>
            .xlsx or .xls files
          </span>

        </div>

        <input
          id="excel-upload"
          type="file"
          accept=".xlsx,.xls"
          onChange={handleFileUpload}
        />

      </label>

    </div>
  );
}

export default ExcelUpload;