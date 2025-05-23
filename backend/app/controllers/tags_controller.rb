class TagsController < ApplicationController
  before_action :set_tags, only: %i[ show update destroy ]

  def index
    if params[:post].present?
      @tags = Tag.joins(:posts).where(posts: { id: params[:post] })
    else
      @tags = Tag.all
    end
    render json: @tags
  end

  def show
    render json: @tag
  end

  def create
  end

  def update
  end

  def destroy
  end

  private
    # Use callbacks to share common setup or constraints between actions.
    def set_tag
      @tag = Tag.find(params.expect(:id))
    end

    # Only allow a list of trusted parameters through.
    def tag_params
      params.expect(tag: [ :title, :body ])
    end
end
