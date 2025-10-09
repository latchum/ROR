import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { contactsAPI } from '../services/contactsAPI';
import type { Contact, ContactsResponse } from '../types/Contact';
import './ContactList.css';

const ContactList: React.FC = () => {
  const [contacts, setContacts] = useState<Contact[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [search, setSearch] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [totalCount, setTotalCount] = useState(0);

  const fetchContacts = async (page = 1, searchTerm = '') => {
    try {
      setLoading(true);
      const response: ContactsResponse = await contactsAPI.getContacts(page, searchTerm);
      setContacts(response.contacts);
      setCurrentPage(response.meta.current_page);
      setTotalPages(response.meta.total_pages);
      setTotalCount(response.meta.total_count);
      setError(null);
    } catch (err) {
      setError('Failed to fetch contacts');
      console.error('Error fetching contacts:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchContacts(currentPage, search);
  }, [currentPage, search]);

  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSearch(e.target.value);
    setCurrentPage(1); // Reset to first page when searching
  };

  const handleDelete = async (id: number, name: string) => {
    if (window.confirm(`Are you sure you want to delete ${name}?`)) {
      try {
        await contactsAPI.deleteContact(id);
        fetchContacts(currentPage, search); // Refresh the list
      } catch (err) {
        setError('Failed to delete contact');
        console.error('Error deleting contact:', err);
      }
    }
  };

  const handlePageChange = (page: number) => {
    setCurrentPage(page);
  };

  if (loading) return <div className="loading">Loading contacts...</div>;
  if (error) return <div className="error">Error: {error}</div>;

  return (
    <div className="contact-list">
      <div className="contact-list-header">
        <h1>Contact Book ({totalCount} contacts)</h1>
        <Link to="/contacts/new" className="button button-primary">
          Add New Contact
        </Link>
      </div>

      <div className="search-bar">
        <input
          type="text"
          placeholder="Search contacts..."
          value={search}
          onChange={handleSearchChange}
          className="search-input"
        />
      </div>

      {contacts.length === 0 ? (
        <div className="no-contacts">
          <p>No contacts found.</p>
          <Link to="/contacts/new" className="button button-primary">
            Create your first contact
          </Link>
        </div>
      ) : (
        <>
          <div className="contacts-grid">
            {contacts.map((contact) => (
              <div key={contact.id} className="contact-card">
                <div className="contact-info">
                  <h3>{contact.first_name} {contact.last_name}</h3>
                  <p className="email">{contact.email}</p>
                  {contact.phone && <p className="phone">{contact.phone}</p>}
                  {contact.notes && <p className="notes">{contact.notes}</p>}
                </div>
                <div className="contact-actions">
                  <Link 
                    to={`/contacts/${contact.id}`} 
                    className="button button-secondary"
                  >
                    View
                  </Link>
                  <Link 
                    to={`/contacts/${contact.id}/edit`} 
                    className="button button-secondary"
                  >
                    Edit
                  </Link>
                  <button
                    onClick={() => handleDelete(contact.id, `${contact.first_name} ${contact.last_name}`)}
                    className="button button-danger"
                  >
                    Delete
                  </button>
                </div>
              </div>
            ))}
          </div>

          {totalPages > 1 && (
            <div className="pagination">
              <button
                onClick={() => handlePageChange(currentPage - 1)}
                disabled={currentPage === 1}
                className="button"
              >
                Previous
              </button>
              
              <span className="page-info">
                Page {currentPage} of {totalPages}
              </span>
              
              <button
                onClick={() => handlePageChange(currentPage + 1)}
                disabled={currentPage === totalPages}
                className="button"
              >
                Next
              </button>
            </div>
          )}
        </>
      )}
    </div>
  );
};

export default ContactList;