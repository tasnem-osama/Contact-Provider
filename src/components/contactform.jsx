function ContactForm({
  formData,
  setFormData,
  editingIndex,
  onAdd,
  onUpdate,
  onCancelEdit,
}) {
  const handleSubmit = (event) => {
  event.preventDefault();

  // Check if the name is empty
  if (!formData.Name.trim()) {
    alert('Please enter a name.');
    return;
  }

  // Check if the phone is empty
  if (!formData.Phone.trim()) {
    alert('Please enter a phone number.');
    return;
  }

  // If we are editing
  if (editingIndex !== null) {
    onUpdate();
  } else {
    // If we are adding
    onAdd();
  }
};

  return (
    <form className="contact-form" onSubmit={handleSubmit}>
      
      <div className="form-group">
        <label htmlFor="name">
          Name
        </label>

        <input
          id="name"
          type="text"
          placeholder="Enter contact name"
          value={formData.Name}
          onChange={(event) =>
            setFormData({
              ...formData,
              Name: event.target.value,
            })
          }
        />
      </div>


      <div className="form-group">
        <label htmlFor="phone">
          Phone Number
        </label>

        <input
          id="phone"
          type="text"
          placeholder="Enter phone number"
          value={formData.Phone}
          onChange={(event) =>
            setFormData({
              ...formData,
              Phone: event.target.value,
            })
          }
        />
      </div>


      <div className="form-buttons">

        <button
          type="submit"
          className="primary-btn"
        >
          {editingIndex !== null
            ? 'Save Changes'
            : 'Add Contact'}
        </button>


        {editingIndex !== null && (
          <button
            type="button"
            className="cancel-btn"
            onClick={onCancelEdit}
          >
            Cancel
          </button>
        )}

      </div>

    </form>
  );
}

export default ContactForm;