import img1 from "../../assets/test1.jpg"
import img2 from "../../assets/test2.jpg"
import img3 from "../../assets/test3.jpg"
import img4 from "../../assets/team.jpg"


const OurTeam = () => {
  return (
    <section id="our-team" className="mx-auto max-w-7xl px-6 py-24 flex flex-col items-center gap-4 w-full">
      {/* Header Section */}
      <div className="flex flex-col items-center gap-1 text-3xl md:text-4xl font-bold text-amber-300 text-center">
        <h2>Our Executive Team</h2>
        <div className="h-0.75 bg-amber-300 rounded-xl w-24"></div>
      </div>

      {/* Description */}
      <div className="max-w-xl mx-auto text-center w-full text-sm mt-2">
        <p>Meet the seasoned experts steering Growth Capital LImited to the forefront of the global investment market.</p>
      </div>

       {/* team cards */}
      <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 w-full mt-24 px-6 md:px-12'>
        {/* team1 */}
        <div className='flex flex-col p-3 rounded-xl bg-amber-300/5 text-white gap-2 max-w-lg mx-auto'>
          <div className="w-full h-64 md:h-48 rounded-xl bg-gray-700/20 border-none">
            <img src={img1} className='w-full h-full rounded-xl border-none object-cover' alt="" />
          </div>
          <div className='gap-5 mr-3'>
            <h2 className='font-bold text-white text-lg'>John Hunt</h2>
            <span className='text-gray-500 text-sm capitalize'>Chief Executive Manager</span>
            <p className='text-xs my-2 text-gray-300'>PhD in Economics, leading our analytics team to identify cross-sector trends. Former portfolio manag...</p>
          </div>
        </div>

        {/* team2 */}
        <div className='flex flex-col p-3 rounded-xl bg-amber-300/5 text-white gap-2 max-w-lg mx-auto'>
          <div className="w-full h-64 md:h-48 rounded-xl bg-gray-700/20 border-none">
            <img src={img2} className='w-full h-full rounded-xl border-none object-cover' alt="" />
          </div>
          <div className='gap-5 mr-3'>
            <h2 className='font-bold text-white text-lg'>Matilda Brown</h2>
            <span className='text-gray-500 text-sm capitalize'>Head of Quantitative Research</span>
            <p className='text-xs my-2 text-gray-300'>MSc in Financial Engineering, building predictive risk models across emerging markets. Former quant...</p>
          </div>
        </div>

        {/* team3 */}
        <div className='flex flex-col p-3 rounded-xl bg-amber-300/5 text-white gap-2 max-w-lg mx-auto'>
          <div className="w-full h-64 md:h-48 rounded-xl bg-gray-700/20 border-none">
            <img src={img3} className='w-full h-full rounded-xl border-none object-cover' alt="" />
          </div>
          <div className='gap-5 mr-3'>
            <h2 className='font-bold text-white text-lg'>David Mensah</h2>
            <span className='text-gray-500 text-sm capitalize'>Director of Data Operations</span>
            <p className='text-xs my-2 text-gray-300'>BSc in Computer Science, overseeing real-time data pipelines and cloud infrastructure. Former lead...</p>
          </div>
        </div>

        {/* team4 */}
        <div className='flex flex-col p-3 rounded-xl bg-amber-300/5 text-white gap-2 max-w-lg mx-auto'>
          <div className="w-full h-64 md:h-48 rounded-xl bg-gray-700/20 border-none">
            <img src={img4} className='w-full h-full rounded-xl border-none object-cover' alt="" />
          </div>
          <div className='gap-5 mr-3'>
            <h2 className='font-bold text-white text-lg'>Claire Bennett</h2>
            <span className='text-gray-500 text-sm capitalize'>VP of Client Strategy</span>
            <p className='text-xs my-2 text-gray-300'>MBA in Finance, turning market intelligence into practical growth plans for clients. Former advisor...</p>
          </div>
        </div>


      </div>


    </section>

  )
}

export default OurTeam;