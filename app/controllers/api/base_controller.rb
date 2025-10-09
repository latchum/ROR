class Api::BaseController < ApplicationController
  # Skip CSRF verification for API requests
  skip_before_action :verify_authenticity_token
  
  # Ensure we respond with JSON
  before_action :set_default_response_format
  
  private
  
  def set_default_response_format
    request.format = :json
  end
end