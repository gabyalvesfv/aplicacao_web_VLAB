class Lesson < ApplicationRecord
  belongs_to :course

  # obrigatório, mínimo 3 caracteres
  validates :title, presence: true, length: { minimum: 3 }
  # valores: "draft" ou "published"
  validates :status, inclusion: { in: %w[draft published] }

  # pega apenas as publicadas
  scope :published, -> { where(status: 'published') }

  # link é opcional
  validates :video_url, format: { with: URI::DEFAULT_PARSER.make_regexp(%w[http https]) }, allow_blank: true
end
