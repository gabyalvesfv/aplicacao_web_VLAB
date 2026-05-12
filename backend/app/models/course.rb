class Course < ApplicationRecord
  # todo curso pertence a um usuário criador
  belongs_to :creator, class_name: "User", foreign_key: "creator_id"
  has_many :lessons, dependent: :destroy

  # tudo isso é obrigatorio 
  validates :name, presence: true
  validates :start_date, presence: true
  validates :end_date, presence: true

  validate :end_date_after_start_date
  # verificação das datas de início e término
  def end_date_after_start_date
    if end_date.present? && start_date.present?
      if end_date < start_date
        errors.add(:end_date, "deve ser igual ou posterior à data de início")
      end
    end
  end

  def created_by?(user)
    # verifica se o id do criador do curso é o mesmo id do usuário logado
    self.creator_id == user.id
  end

  def lessons_count
    lessons.count
  end
end
