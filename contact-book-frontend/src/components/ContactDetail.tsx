import React, { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { contactsAPI } from '../services/contactsAPI';
import type { Contact } from '../types/Contact';
import './ContactDetail.css';

const ContactDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [contact, setContact] = useState<Contact | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchContact = async () => {
      if (!id) return;
      
      try {
        setLoading(true);
        const contactData: Contact = await contactsAPI.getContact(parseInt(id));
        setContact(contactData);
        setError(null);
      } catch (err) {
        setError('Failed to fetch contact');
        console.error('Error fetching contact:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchContact();
  }, [id]);

  const handleDelete = async () => {
    if (!contact) return;
    
    if (window.confirm(`Are you sure you want to delete ${contact.first_name} ${contact.last_name}?`)) {
      try {
        await contactsAPI.deleteContact(contact.id);
        navigate('/');
      } catch (err) {
        setError('Failed to delete contact');
        console.error('Error deleting contact:', err);
      }
    }
  };

  if (loading) return <div className="loading">Loading contact...</div>;
  if (error) return <div className="error">Error: {error}</div>;
  if (!contact) return <div className="error">Contact not found</div>;

  return (
    <div className="contact-detail">
      <div className="contact-detail-header">
        <Link to="/" className="back-link">← Back to Contacts</Link>
        <div className="contact-actions">
          <Link 
            to={`/contacts/${contact.id}/edit`} 
            className="button button-primary"
          >
            Edit Contact
          </Link>
          <button
            onClick={handleDelete}
            className="button button-danger"
          >
            Delete Contact
          </button>
        </div>
      </div>

      <div className="contact-card-detail">
        <div className="contact-avatar">
          <div className="avatar-placeholder">
            {contact.first_name.charAt(0)}{contact.last_name.charAt(0)}
          </div>
        </div>

        <div className="contact-info-detail">
          <h1 className="contact-name">
            {contact.first_name} {contact.last_name}
          </h1>

          <div className="contact-fields">
            <div className="field">
              <label>Email:</label>
              <a href={`mailto:${contact.email}`} className="field-value email-link">
                {contact.email}
              </a>
            </div>

            {contact.phone && (
              <div className="field">
                <label>Phone:</label>
                <a href={`tel:${contact.phone}`} className="field-value phone-link">
                  {contact.phone}
                </a>
              </div>
            )}

            {contact.notes && (
              <div className="field">
                <label>Notes:</label>
                <p className="field-value notes">{contact.notes}</p>
              </div>
            )}

            <div className="field">
              <label>Created:</label>
              <span className="field-value">
                {new Date(contact.created_at).toLocaleDateString()}
              </span>
            </div>

            <div className="field">
              <label>Last Updated:</label>
              <span className="field-value">
                {new Date(contact.updated_at).toLocaleDateString()}
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ContactDetail;