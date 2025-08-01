class TagSimilarity < ApplicationRecord
  belongs_to :tag, class_name: 'Tag', foreign_key: 'tag_id'
  belongs_to :target_tag, class_name: 'Tag', foreign_key: 'target_tag_id'
end
