  Rails.application.routes.draw do
    get "courses/index"
    devise_for :users, controllers: {
      sessions: 'users/sessions'
    }

    # rotas cursos e aulas 
    resources :courses do
      resources :lessons, only: [:index, :create, :update, :destroy]
    end 

    # pagina inicial
    root "courses#index"
    
    get "up" => "rails/health#show", as: :rails_health_check
  end
