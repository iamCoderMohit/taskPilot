function Blur({setConfirm}: {setConfirm : React.Dispatch<React.SetStateAction<boolean>>}) {
  return (
    <div 
    onClick={() => setConfirm(false)}
    className="fixed w-screen h-screen inset-0 bg-opacity-30 backdrop-blur-sm z-5"></div>
  );
}

export default Blur;
