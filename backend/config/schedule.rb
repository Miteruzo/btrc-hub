every 1.day, at: '3:00 pm' do
  rake 'nico:sync', environment: 'production'
end
