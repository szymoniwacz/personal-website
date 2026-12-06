# Fresh isolated demo databases only. Do not run against existing application data.
ids = ['00000000-0054-4000-8000-000000000001', '00000000-0054-4000-8000-000000000002']
ids.each_with_index do |id, index|
  Application.create!(id: id, name: "Synthetic demo #{index + 1}", api_key_digest: ApplicationApiKey.digest(ApplicationApiKey.generate))
end
ENV['EVENT_COUNT']='3000'
ENV['SEED']='54'
ENV['FROM']='2026-11-01T00:00:00Z'
ENV['TO']='2026-11-08T00:00:00Z'
ENV['APPLICATION_IDS']=ids.join(',')
Rails.application.load_tasks
Rake::Task['events:generate'].invoke
