Rails.application.routes.draw do
  namespace :api do
    namespace :v1 do
      resources :contacts
      resources :users, except: [:index]
      post 'auth/login', to: 'users#sign_in'
      delete 'auth/logout', to: 'users#sign_out'
    end
  end

  get "up" => "rails/health#show", as: :rails_health_check
end
