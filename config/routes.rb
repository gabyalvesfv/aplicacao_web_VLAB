Rails.application.routes.draw do
  root "users#new"
  # acessa a parte de cadastro
  get "/signup", to: "users#new"
  # processa o cadatro
  post "/users", to: "users#create"


  get "up" => "rails/health#show", as: :rails_health_check
end
