// A welcome for anyone who opens DevTools on Voya. It is purely for fun:
// nothing secret is ever shipped to the browser, so there is nothing here
// to hide. API keys and passwords live only on the server.

const brand = 'font: 800 42px "Plus Jakarta Sans", system-ui, sans-serif; color: #0ea5e9; text-shadow: 2px 2px 0 #0f172a;';
const big = 'font: 700 16px system-ui, sans-serif; color: #f59e0b;';
const body = 'font: 13px/1.6 system-ui, sans-serif; color: inherit;';
const code = 'font: 600 13px ui-monospace, monospace; color: #22c55e; background: rgba(34,197,94,.12); padding: 1px 5px; border-radius: 4px;';
const warn = 'font: 700 14px system-ui, sans-serif; color: #fff; background: #dc2626; padding: 6px 10px; border-radius: 6px;';

const trolls: Record<string, string> = {
  apiKey: '🔑 Nice try! The real keys are on the server, sipping chai with a view of the Himalayas ☕🏔️',
  API_KEY: '🔑 SHOUTING WON’T HELP. The keys are still on the server. 📢',
  secrets: '🤫 The only secret here is the perfect momo recipe. And we’re not telling.',
  password: '🙈 It’s hunter2. Wait, all you see is *******?',
  admin: '👑 Congratulations, you are now the admin of… your own browser tab.',
  sudo: '🚫 You are not in the sudoers file. This incident will be reported to the travel police. 📝',
  token: '🎟️ The only token here is a token of our appreciation for your curiosity. 💙',
};

function hack() {
  const steps = [
    '> Connecting to Voya mainframe…',
    '> Bypassing firewall with a strongly worded letter…',
    '> Downloading more RAM… 99%',
    '> Decrypting secrets.zip (password: password)…',
    '> Hacking the Gibson…',
  ];
  steps.forEach((line, i) => setTimeout(() => console.log(`%c${line}`, code), (i + 1) * 650));
  setTimeout(() => {
    console.log('%c ACCESS DENIED 🙅 ', warn);
    console.log('%cJust kidding, there was never anything to hack. 😄 Since you’re here anyway, go plan a trip 🌍✈️', body);
  }, (steps.length + 1) * 650);
  return '🕶️ Initiating elite hacker mode…';
}

export function installDevtoolsEasterEgg() {
  if (typeof window === 'undefined') return;
  const flagged = window as unknown as Record<string, unknown>;
  if (flagged.__voyaEasterEgg) return; // Hot reload in development runs this module again.
  Object.defineProperty(window, '__voyaEasterEgg', { value: true });

  console.log('%c🧭 Voya', brand);
  console.log('%cWell, well, well… look who opened DevTools. 🕵️', big);
  console.log(
    '%cHey there, explorer 👋 You’ve wandered off the map.\n' +
    'Looking for API keys? We hid them somewhere you’ll never find them: not in your browser. 🔐\n' +
    'Feeling brave? Try typing %capiKey%c, %cpassword%c, %csudo%c or %chack()%c',
    body, code, body, code, body, code, body, code, body,
  );
  console.log('%c⚠️ Stop! If someone told you to paste something here, it’s a scam to steal your Voya account. Close this panel. ', warn);
  console.log('%cFound a real bug? Be a hero, not a villain 🦸 Report it privately: prempaudel05@gmail.com', body);

  for (const [name, message] of Object.entries(trolls)) {
    if (name in window) continue; // Never shadow anything the page really uses.
    Object.defineProperty(window, name, { get: () => message, configurable: true });
  }
  if (!('hack' in window)) Object.defineProperty(window, 'hack', { value: hack, configurable: true });
}
