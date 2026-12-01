import { useEffect } from 'react';
import { Platform } from 'react-native';

// Web/TWA'da ana ekranda geri tuşuna basınca uygulama hemen kapanmasın:
// ilk basışta uyarı gösterilir, 2 sn içinde ikinci basışta gerçekten çıkılır.
// Yalnızca bu kancanın bağlı olduğu ekranda (ana sayfa) aktiftir; alt
// sayfalarda normal geri davranışı bozulmaz.
export function useExitGuard(onBlock: () => void) {
  useEffect(() => {
    if (Platform.OS !== 'web' || typeof window === 'undefined') return;

    let last = 0;
    const push = () => {
      try { window.history.pushState(null, '', window.location.href); } catch {}
    };
    // Fazladan bir geçmiş girdisi: ilk geri basışı bunu yutar.
    push();

    const onPop = () => {
      if (Date.now() - last < 2000) {
        // Onaylandı: dinleyiciyi bırak ve gerçekten geri git (TWA'da çıkış).
        window.removeEventListener('popstate', onPop);
        try { window.history.back(); } catch {}
        return;
      }
      last = Date.now();
      push(); // sentinel'i geri koy
      onBlock();
    };

    window.addEventListener('popstate', onPop);
    return () => window.removeEventListener('popstate', onPop);
  }, [onBlock]);
}
