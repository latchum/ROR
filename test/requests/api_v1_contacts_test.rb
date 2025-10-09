require 'test_helper'

class Api::V1::ContactsControllerTest < ActionDispatch::IntegrationTest
  setup do
    @contact = contacts(:one)
    @valid_params = {
      contact: {
        first_name: "John",
        last_name: "Doe",
        email: "john@example.com",
        phone: "123-456-7890"
      }
    }
  end

  test "should get index" do
    get api_v1_contacts_url, as: :json
    assert_response :success

    json_response = JSON.parse(response.body)
    assert_includes json_response.keys, "contacts"
    assert_includes json_response.keys, "meta"
  end

  test "should show contact" do
    get api_v1_contact_url(@contact), as: :json
    assert_response :success
  end

  test "should create contact" do
    assert_difference('Contact.count') do
      post api_v1_contacts_url, 
           params: @valid_params,
           as: :json
    end

    assert_response :created
  end

  test "should not create contact with invalid params" do
    post api_v1_contacts_url, 
         params: { contact: { first_name: "" } },
         as: :json
    
    assert_response :unprocessable_entity
  end

  test "should update contact" do
    patch api_v1_contact_url(@contact),
          params: @valid_params,
          as: :json
    
    assert_response :success
  end

  test "should destroy contact" do
    assert_difference('Contact.count', -1) do
      delete api_v1_contact_url(@contact), as: :json
    end

    assert_response :no_content
  end

  test "should return not found for non-existent contact" do
    get api_v1_contact_url(id: 'nonexistent'), as: :json
    assert_response :not_found
  end

  test "should paginate results" do
    get api_v1_contacts_url, params: { page: 1 }, as: :json
    assert_response :success
    
    json_response = JSON.parse(response.body)
    assert_includes json_response['meta'].keys, "total_pages"
    assert_includes json_response['meta'].keys, "current_page"
  end

  test "should search contacts" do
    get api_v1_contacts_url, params: { search: @contact.first_name }, as: :json
    assert_response :success
    
    json_response = JSON.parse(response.body)
    assert_not_empty json_response['contacts']
  end
end