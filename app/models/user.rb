class User < ApplicationRecord
  # Authentication
  has_secure_password

  # Associations
  has_many :contacts, dependent: :destroy

  # Validations
  validates :email, presence: true, 
                   uniqueness: { case_sensitive: false },
                   format: { with: URI::MailTo::EMAIL_REGEXP }
  validates :password, length: { minimum: 6 }, if: -> { new_record? || !password.nil? }

  # Callbacks
  before_save { email.downcase! }

  # Instance methods
  def self.authenticate(email, password)
    user = find_by(email: email.downcase)
    user && user.authenticate(password) ? user : nil
  end
end
