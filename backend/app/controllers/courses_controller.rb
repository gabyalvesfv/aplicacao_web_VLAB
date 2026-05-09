class CoursesController < ApplicationController
  def index
    @courses = Course.all
    render json: @courses
  end

  def create 
    @course = Course.new(course_params)
    @course.creator = User.first 

    if @course.save
      render json: @course, status: :created
    else
      render json: @course.errors, status: :unprocessable_entity
    end
  end 

  def course_params
    params.require(:course).permit(:name, :description, :start_date, :end_date)
  end     
end
