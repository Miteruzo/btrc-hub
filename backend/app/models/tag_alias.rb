class TagAlias < ApplicationRecord
  belongs_to :tag

  validates :tag_id, presence: true
  validates :name, presence: true, length: { maximum: 255 }, uniqueness: true
end
