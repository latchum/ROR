class Api::V1::UsersController < Api::BaseController
  include ExceptionHandler
  include Authenticable
  
  skip_before_action :authenticate_request, only: [:create, :sign_in]
  before_action :set_user, only: [:show, :update, :destroy]

  # POST /api/v1/users (Registration)
  def create
    @user = User.new(user_params)
    
    if @user.save
      token = JsonWebToken.encode(user_id: @user.id)
      render json: { 
        user: user_json(@user), 
        token: token,
        message: 'User created successfully' 
      }, status: :created
    else
      render json: { 
        errors: @user.errors.full_messages 
      }, status: :unprocessable_entity
    end
  end

  # POST /api/v1/auth/login (Authentication)
  def sign_in
    @user = User.authenticate(params[:email], params[:password])
    
    if @user
      token = JsonWebToken.encode(user_id: @user.id)
      render json: { 
        user: user_json(@user), 
        token: token,
        message: 'Login successful' 
      }, status: :ok
    else
      render json: { 
        error: 'Invalid email or password' 
      }, status: :unauthorized
    end
  end

  # DELETE /api/v1/auth/logout
  def sign_out
    # In a JWT-based system, you'd invalidate the token here
    # For now, just return success
    render json: { message: 'Logout successful' }, status: :ok
  end

  # GET /api/v1/users/:id
  def show
    render json: { user: user_json(@user) }
  end

  # PATCH/PUT /api/v1/users/:id
  def update
    if @user.update(user_params)
      render json: { 
        user: user_json(@user), 
        message: 'User updated successfully' 
      }
    else
      render json: { 
        errors: @user.errors.full_messages 
      }, status: :unprocessable_entity
    end
  end

  # DELETE /api/v1/users/:id
  def destroy
    @user.destroy
    render json: { message: 'User and all associated contacts deleted successfully' }
  end

  private

  def set_user
    @user = User.find(params[:id])
  rescue ActiveRecord::RecordNotFound
    render json: { error: 'User not found' }, status: :not_found
  end

  def user_params
    params.require(:user).permit(:email, :password, :password_confirmation)
  end

  def user_json(user)
    {
      id: user.id,
      email: user.email,
      created_at: user.created_at,
      contacts_count: user.contacts.count
    }
  end
end