import { useState } from 'react';
import './App.css';

import ExcelUpload from './components/excelUpload';
import ContactForm from './components/contactform';
import ContactCard from './components/contactCard';
import SearchBar from './components/search';
import SortSelect from './components/sort';
import ExcelDownload from './components/excelDownload';

function App() {
  // =========================================
  // STATE
  // =========================================

  // All contacts
  const [contacts, setContacts] = useState([]);

  // Search value
  const [searchTerm, setSearchTerm] = useState('');

  // Sort option
  const [sortOrder, setSortOrder] = useState('default');

  // Contact currently being edited
  const [editingIndex, setEditingIndex] = useState(null);

  // Add/Edit form data
  const [formData, setFormData] = useState({
    Name: '',
    Phone: '',
  });


  // =========================================
  // ADD CONTACT
  // =========================================

  const handleAdd = () => {
    setContacts([...contacts, formData]);

    setFormData({
      Name: '',
      Phone: '',
    });
  };


  // =========================================
  // EDIT CONTACT
  // =========================================

  const handleEdit = (contact, index) => {
    setEditingIndex(index);

    setFormData({
      Name: contact.Name,
      Phone: contact.Phone,
    });
  };


  // =========================================
  // UPDATE CONTACT
  // =========================================

  const handleUpdate = () => {
    const updatedContacts = [...contacts];

    updatedContacts[editingIndex] = formData;

    setContacts(updatedContacts);

    setEditingIndex(null);

    setFormData({
      Name: '',
      Phone: '',
    });
  };


  // =========================================
  // DELETE CONTACT
  // =========================================

  const handleDelete = (indexToDelete) => {
    const updatedContacts = contacts.filter(
      (_, index) => index !== indexToDelete
    );

    setContacts(updatedContacts);
  };


  // =========================================
  // CANCEL EDIT
  // =========================================

  const handleCancelEdit = () => {
    setEditingIndex(null);

    setFormData({
      Name: '',
      Phone: '',
    });
  };


  // =========================================
  // SEARCH + SORT
  // =========================================

  const filteredContacts = contacts
    .filter((contact) => {
      const name = contact.Name.toLowerCase();
      const phone = contact.Phone.toString();

      return (
        name.includes(searchTerm.toLowerCase()) ||
        phone.includes(searchTerm)
      );
    })
    .sort((a, b) => {
      // A → Z
      if (sortOrder === 'az') {
        return a.Name.localeCompare(b.Name);
      }

      // Z → A
      if (sortOrder === 'za') {
        return b.Name.localeCompare(a.Name);
      }

      // Default
      return 0;
    });


  // =========================================
  // UI
  // =========================================

  return (
    <div className="app">

      <div className="app-container">

        {/* ================= HEADER ================= */}

        <header className="app-header">

          <h1>
            Excel Contact Manager
          </h1>

          <p>
            Upload, manage, search and download your contacts
          </p>

        </header>


        {/* ================= CONTROLS ================= */}

        <div className="controls">

          {/* Upload Excel */}

          <ExcelUpload
            setContacts={setContacts}
          />


          {/* Add / Edit Form */}

          <ContactForm
            formData={formData}
            setFormData={setFormData}
            editingIndex={editingIndex}
            onAdd={handleAdd}
            onUpdate={handleUpdate}
            onCancelEdit={handleCancelEdit}
          />


          {/* Search */}

          <div className="search-sort-toolbar">

  <SearchBar
    searchTerm={searchTerm}
    setSearchTerm={setSearchTerm}
  />

  <SortSelect
    sortOrder={sortOrder}
    setSortOrder={setSortOrder}
  />

</div>


          {/* Total */}

          <div className="contacts-summary">
  <div>
    <span className="summary-label">
      Total Contacts
    </span>

    <strong className="summary-number">
      {contacts.length}
    </strong>
  </div>

  <ExcelDownload contacts={contacts} />
</div>

        </div>


        {/* ================= CONTACT CARDS ================= */}

        <div className="contacts-grid">

          {filteredContacts.map((contact) => {

            const originalIndex =
              contacts.indexOf(contact);

            return (
              <ContactCard
                key={originalIndex}

                contact={contact}

                onEdit={() =>
                  handleEdit(
                    contact,
                    originalIndex
                  )
                }

                onDelete={() =>
                  handleDelete(
                    originalIndex
                  )
                }
              />
            );

          })}

        </div>



      </div>

    </div>
  );
}

export default App;