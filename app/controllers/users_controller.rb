class UsersController < ApplicationController
  def new
    @user = User.new
  end

  def create
    @user = User.new(user_params)
    if @user.save
      # caso a conta seja criada com sucesso
      redirect_to root_path, notice: "Usuário criado com sucesso"
    else # caso haja erro
      render :new, status: :unprocessable_entity
    end
  end
  # define quais as informações de cadastro serão recebidas
  def user_params
    params.require(:user).permit(:name, :email, :password, :password_confirmation)
  end
end