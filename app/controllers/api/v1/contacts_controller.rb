module Api
  module V1
    class ContactsController < Api::BaseController
      include ExceptionHandler
      include Authenticable
      
      rescue_from ActiveRecord::RecordNotFound, with: :not_found_response
      rescue_from ActiveRecord::RecordInvalid, with: :invalid_response

      def index
        @contacts = current_user.contacts.sorted
                         .search(params[:search])
                         .page(params[:page])
                         .per(20)

        render json: {
          contacts: @contacts,
          meta: {
            total_pages: @contacts.total_pages,
            current_page: @contacts.current_page,
            total_count: @contacts.total_count
          }
        }
      end

      def show
        @contact = current_user.contacts.find(params[:id])
        render json: @contact
      end

      def create
        @contact = current_user.contacts.create!(contact_params)
        render json: @contact, status: :created
      end

      def update
        @contact = current_user.contacts.find(params[:id])
        @contact.update!(contact_params)
        render json: @contact
      end

      def destroy
        @contact = current_user.contacts.find(params[:id])
        @contact.destroy
        head :no_content
      end

      private

      def contact_params
        params.require(:contact).permit(:first_name, :last_name, :email, :phone, :notes)
      end

      def not_found_response
        render json: { error: 'Contact not found' }, status: :not_found
      end

      def invalid_response(exception)
        render json: { errors: exception.record.errors.full_messages }, 
               status: :unprocessable_entity
      end
    end
  end
end