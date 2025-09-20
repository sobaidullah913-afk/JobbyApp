const SkillsCard = props => {
  const {skillDetails} = props
  const {imageUrl, name} = skillDetails

  return (
    <li className="skills-item">
      <div className="skills-contain">
        <img src={imageUrl} className="skills-image" alt={name} />
        <p className="skill-name">{name}</p>
      </div>
    </li>
  )
}

export default SkillsCard
