#!/usr/bin/env ruby

require 'net/http'
require 'json'
require 'uri'

# Test JWT Authentication System

def make_request(method, path, data = nil, token = nil)
  uri = URI("http://localhost:3000#{path}")
  
  case method.upcase
  when 'POST'
    request = Net::HTTP::Post.new(uri)
  when 'GET'
    request = Net::HTTP::Get.new(uri)
  when 'DELETE'
    request = Net::HTTP::Delete.new(uri)
  end
  
  request['Content-Type'] = 'application/json'
  request['Authorization'] = "Bearer #{token}" if token
  request.body = data.to_json if data
  
  response = Net::HTTP.start(uri.hostname, uri.port) do |http|
    http.request(request)
  end
  
  puts "#{method} #{path} - Status: #{response.code}"
  puts "Response: #{response.body}"
  puts "-" * 50
  
  JSON.parse(response.body) rescue response.body
end

puts "Testing JWT Authentication System"
puts "=" * 50

# Test 1: User Registration
puts "1. Testing User Registration"
user_data = {
  user: {
    email: "jwt_test@example.com",
    password: "password123",
    password_confirmation: "password123"
  }
}

registration_response = make_request('POST', '/api/v1/users', user_data)
token = registration_response['token'] if registration_response.is_a?(Hash)
user_id = registration_response.dig('user', 'id') if registration_response.is_a?(Hash)

# Test 2: Create Contact with JWT Token
if token
  puts "2. Testing Protected Endpoint - Create Contact"
  contact_data = {
    contact: {
      first_name: "John",
      last_name: "Doe",
      email: "john.doe@example.com",
      phone: "123-456-7890"
    }
  }
  
  make_request('POST', '/api/v1/contacts', contact_data, token)
end

# Test 3: Try to access contacts without token (should fail)
puts "3. Testing Unauthorized Access (should fail)"
make_request('GET', '/api/v1/contacts', nil, nil)

# Test 4: Delete User Account
if token && user_id
  puts "4. Testing Delete User Account"
  make_request('DELETE', "/api/v1/users/#{user_id}", nil, token)
end

puts "\nJWT Authentication Testing Complete!"
puts "=" * 50