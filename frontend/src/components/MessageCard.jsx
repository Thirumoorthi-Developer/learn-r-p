function MessageCard({ text }) {
  return (
    <div className="bg-white shadow-xl rounded-2xl px-10 py-8">
      <h1 className="text-3xl md:text-5xl font-bold text-indigo-600 text-center">
        {text}
      </h1>
    </div>
  );
}

export default MessageCard;