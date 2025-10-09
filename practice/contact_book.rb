module Trackable
  def track_login
    puts "#{@name} logged in at #{Time.now}"
  end
end

# base class for User
class User
  include Trackable
  attr_reader :name,:email

  def initialize(name,email)
    @name = name
    @email = email
  end
end

# admins user

class Admin < User
  def initialize(name,email,access_level)
    super(name,email)
    @access_level = access_level
  end
end

class Customer < User
  def initialize(name,email,membership_level)
    super(name,email)
    @membership_level = membership_level
  end
end

class UserManager
  attr_accessor :users

  def initialize
    @users = []

  end
  def add_users(user)
    @users << user unless users.any? {|u|  user.email == u.email}
  end
  def list_users
    puts "\n All Users:"
    @users.each { |u| puts "#{u.name}" }
  end

  def track_all_logins
    puts "\n Tracking Logins:"
    @users.each(&:track_login)
  end

end

admin = Admin.new('naidu','naidu@gmail.com','super')
customer = Customer.new('raj','raj@gmail.com','platinum')

manager = UserManager.new
manager.add_users(admin)
manager.add_users(customer)
manager.list_users
manager.track_all_logins
