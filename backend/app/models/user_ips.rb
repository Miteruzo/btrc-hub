class UserIp < ApplicationRecord
  belongs_to :user
  belongs_to :ip_address

  validates :user_id, presence: true
  validates :ip_address_id, presence: true
end
