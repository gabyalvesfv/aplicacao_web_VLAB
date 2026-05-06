class User < ApplicationRecord
    has_secure_password

    # verifica se o nome não está em branco e se tem no mínimo 3 caracteres
    validates :name, presence: true, length: {minimum: 3}
    # verifica se o email não está em branco e se já foi cadastrado
    validates :email, presence: true, uniqueness: true, format: {with: URI::MailTo::EMAIL_REGEXP}
    # verifica se a senha não está em branco 
    validates :password, presence: true

    has_many :courses
end
