class User < ApplicationRecord
  # Include default devise modules. Others available are:
  # :confirmable, :lockable, :timeoutable, :trackable and :omniauthable
  devise :database_authenticatable, :registerable,
         :recoverable, :rememberable, :validatable

    # verifica se o nome não está em branco e se tem no mínimo 3 caracteres
    validates :name, presence: true, length: {minimum: 3}
    
    # um usuário pode criar mais de um curso 
    has_many :courses, foreign_key: :creator_id
    
end
