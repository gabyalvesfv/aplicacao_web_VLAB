class ApplicationController < ActionController::API
  include ActionController::Cookies
  include ActionController::MimeResponds

  before_action :configure_permitted_parameters, if: :devise_controller?

  protected

  def configure_permitted_parameters
    # nome no cadastro 
    devise_parameter_sanitizer.permit(:sign_up, keys: [:name])
    # atualização do nome depois
    devise_parameter_sanitizer.permit(:account_update, keys: [:name])
  end
end
