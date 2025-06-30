class PostTag < ApplicationRecord
  belongs_to :post
  belongs_to :tag, counter_cache: :post_count

  validates :post_id, presence: true
  validates :tag_id, presence: true
end
