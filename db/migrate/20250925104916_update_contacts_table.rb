class UpdateContactsTable < ActiveRecord::Migration[8.0]
  def change
    # Remove the old name column and add first_name and last_name
    remove_column :contacts, :name, :string
    add_column :contacts, :first_name, :string, null: false
    add_column :contacts, :last_name, :string, null: false
    add_column :contacts, :notes, :text
    
    # Update the email column to be non-null
    change_column :contacts, :email, :string, null: false
    
    # Add indexes
    add_index :contacts, :email, unique: true
    add_index :contacts, [:last_name, :first_name]
  end
end
