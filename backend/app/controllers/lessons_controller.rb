class LessonsController < ApplicationController
    # usuário precisa estar logado
    before_action :authenticate_user!
    # busca o curso 
    before_action :set_course
    # apenas o criador do curso pode criar/editar/excluir aulas daquele curso
    before_action :authorize_creator!, only: [:create, :update, :destroy]

    # aulas de um curso
    def index 
        @lessons = current_user.courses.includes(:lessons)
        render json: @lessons, include: :lessons
    end

    # cria aula 
    def create 
        # aula linkada ao curso
        @lesson = @course.lessons.build(lesson_params)

        if @lesson.save
            render json: @lesson, status: :created
        else
            render json: @lesson.errors, status: :unprocessable_entity
        end
    end
    
    # dados da aula ja criada
    def update 
        @lesson = @course.lessons.find(params[:id])
        if @lesson.update(lesson_params)
            render json: @lesson
        else
            render json: @lesson.errors, status: :unprocessable_entity
        end
    end
    
    # remove aula 
    def destroy
        @lesson = @course.lessons.find(params[:id])
        @lesson.destroy
        head :no_content
    end 

    # busca curso pelo ID
    def set_course 
        @course = Course.find(params[:course_id])
    end

    # barra usuários intrusos
    def authorize_creator!
        unless @course.created_by?(current_user)
            render json: { error: "Você não é o dono deste curso." }, status: :forbidden
        end
    end 

    def lesson_params
        params.require(:lesson).permit(:title, :status, :video_url)
    end
end
