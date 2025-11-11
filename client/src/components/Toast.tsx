
// Simple Toast – erscheint unten rechts und verschwindet automatisch

export function Toast({ msg }: { msg: string }) {
  return (
    <div className="fixed bottom-4 right-4 bg-black text-white px-3 py-2 rounded-md shadow-lg">
      {msg}
    </div>
  );
}
