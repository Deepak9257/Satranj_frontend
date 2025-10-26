import Board from "../components/Board"

const Home = () => {

    return <>

        <div className="w-screen h-screen">

            <div className="flex flex-col justify-between  items-center border size-full">

                <h1 className=" p-2 text-center text-2xl ">  Satranj </h1>

                <div className="size-full border flex flex-col justify-center items-center">
                    <Board />   
                </div>

            </div>
        </div>

    </>
}

export default Home;