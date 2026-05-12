class CoursesController < ApplicationController
  before_action :authenticate_user!

  def index
    @courses = Course.all
  
    # filtras as aulas de acordo com os donos
    render json: @courses.map { |course|
      # ve se o usuário logado é o dono do curso
      is_owner = (course.creator_id == current_user.id)

      # se for dono pega todas, do contrário só as publicadas
      lessons = is_owner ? course.lessons : course.lessons.published

      # retorna o curso com as aulas filtradas
      course.as_json(include: :creator).merge(lessons: lessons)
    }
  end

  def create 
    @course = Course.new(course_params)
    @course.creator = current_user
    if @course.save
      render json: @course, status: :created
    else
      # Isso vai cuspir no log do terminal EXATAMENTE por que falhou
      puts @course.errors.full_messages
      render json: @course.errors, status: :unprocessable_entity
    end
  end 

  def update
    @course = Course.find(params[:id])
    
    if @course.update(course_params)
      render json: @course
    else
      render json: @course.errors, status: :unprocessable_entity
    end
  end

  def course_params
    params.require(:course).permit(:name, :description, :start_date, :end_date)
  end     

  def destroy
    course = current_user.courses.find(params[:id])
    course.destroy
    head :no_content
  rescue ActiveRecord::RecordNotFound
    render json: { error: "Não autorizado ou não encontrado" }, status: :not_found
  end
end
