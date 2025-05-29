class RemoveColumnFromUserPostView < ActiveRecord::Migration[8.0]
  def change
    remove_column :user_post_views, :viewed
  end
end
