# Create some sample contacts
puts "Creating sample contacts..."

contacts = [
  {
    first_name: "John",
    last_name: "Doe",
    email: "john.doe@example.com",
    phone: "123-456-7890",
    notes: "A sample contact for testing"
  },
  {
    first_name: "Jane",
    last_name: "Smith",
    email: "jane.smith@example.com",
    phone: "987-654-3210",
    notes: "Another test contact"
  },
  {
    first_name: "Bob",
    last_name: "Johnson",
    email: "bob.johnson@example.com",
    phone: "555-123-4567",
    notes: "Third test contact"
  },
  {
    first_name: "Alice",
    last_name: "Williams",
    email: "alice.williams@example.com",
    phone: "555-987-6543",
    notes: "Fourth test contact"
  },
  {
    first_name: "Charlie",
    last_name: "Brown",
    email: "charlie.brown@example.com",
    phone: "555-456-7890",
    notes: "Fifth test contact"
  }
]

contacts.each do |contact_attrs|
  contact = Contact.find_or_create_by(email: contact_attrs[:email]) do |c|
    c.first_name = contact_attrs[:first_name]
    c.last_name = contact_attrs[:last_name]
    c.phone = contact_attrs[:phone]
    c.notes = contact_attrs[:notes]
  end
  puts "Created/Found: #{contact.first_name} #{contact.last_name}"
end

puts "Seed data created successfully!"
