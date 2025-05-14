class Setting < ApplicationRecord
  belongs_to :user

  validates :user_id, presence: true
  validates :key, presence: true, length: { maximum: 255 }
  validates :value, presence: true
end
