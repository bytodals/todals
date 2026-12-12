
type Idea = {
  id: string
  type: 'caption' | 'thread' | 'concept' | 'draft'
  title: string
  content: string
  timestamp: string
}

type IdeaVaultProps = {
  ideas?: Idea[]
}

export function IdeaVault({ ideas = [] }: IdeaVaultProps) {
  return (
    <section className="dashboard-module idea-vault">
      <div className="module-header">
        <div>
          <h2>Ideas</h2>
        </div>
        
      </div>

      <div className="module-content">
        {ideas.length > 0 ? (
          <div className="ideas-list">
            {ideas.slice(0, 3).map((idea) => (
              <article key={idea.id} className="idea-item">
                <div className="idea-meta">
                  <span className="idea-type">{idea.type}</span>
                  <time>{idea.timestamp}</time>
                </div>
                <h3>{idea.title}</h3>
                <p>{idea.content}</p>
              </article>
            ))}
          </div>
        ) : (
          <div className="empty-state">
            <p>Idea storage is not implemented yet.</p>
            
          </div>
        )}
      </div>
    </section>
  )
}
