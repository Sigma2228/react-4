import data from '../data/data.json'
import css from './statistics.module.css'
const Statistic = () => {
    return (
        <>
        <h2 className='title'>UPLOAD STATS</h2>
        <ul className={css.list}> 
        {data.map((item) =>
                <li className={css.li} key={item.id} style={{ backgroundColor: item.color }}>{item.label} <span>{item.percentage}%</span></li>
            )}
            </ul>
        </>
    )
}
export default Statistic