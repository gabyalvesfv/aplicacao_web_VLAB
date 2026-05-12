class FixUserColumnsForDevise < ActiveRecord::Migration[8.0]
  def change
    # Remove a coluna antiga do bcrypt
    remove_column :users, :password_digest, :string
    
    # Adiciona a coluna correta do Devise se ela não existir
    # O null: false e default: "" são padrões do Devise
    add_column :users, :encrypted_password, :string, null: false, default: ""
  end
end