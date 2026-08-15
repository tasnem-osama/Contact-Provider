function ContactCard({
  contact,
  onEdit,
  onDelete,
}) {
  // Get the first letter of the contact name
  const firstLetter = contact.Name
    ? contact.Name.charAt(0).toUpperCase()
    : '?';

  return (
    <div className="contact-card">

      {/* Avatar */}
      <div className="contact-avatar">
        {firstLetter}
      </div>

      {/* Contact Information */}
      <div className="contact-info">

        <h3>
          {contact.Name}
        </h3>

        <p>
          {contact.Phone}
        </p>

      </div>

      {/* Card Actions */}
      <div className="contact-actions">

        <button
          className="edit-btn"
          onClick={onEdit}
        >
          Edit
        </button>

        <button
          className="delete-btn"
          onClick={onDelete}
        >
          Delete
        </button>

      </div>

    </div>
  );
}

export default ContactCard;