class Contact < ApplicationRecord
  # Associations
  belongs_to :user

  # Validations
  validates :first_name, presence: true
  validates :last_name, presence: true
  validates :email, presence: true, 
                   uniqueness: { case_sensitive: false },
                   format: { with: URI::MailTo::EMAIL_REGEXP }
  
  # Scopes
  scope :sorted, -> { order(last_name: :asc, first_name: :asc) }
  scope :search, ->(term) { 
    where("LOWER(first_name) LIKE :term OR LOWER(last_name) LIKE :term OR LOWER(email) LIKE :term",
          term: "%#{term.downcase}%") if term.present?
  }

  # Instance methods
  def full_name
    "#{first_name} #{last_name}"
  end
end
