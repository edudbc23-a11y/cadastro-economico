import { bootstrapApplication } from '@angular/platform-browser';
import { provideRouter, withComponentInputBinding } from '@angular/router';
import { AppComponent } from './app/app.component';
import { routes } from './app/app.routes';

bootstrapApplication(AppComponent, {
  providers: [provideRouter(routes, withComponentInputBinding())]
}).catch((error: unknown) => {
  console.error(error);
  const message = error instanceof Error ? error.message : String(error);
  document.body.innerHTML = `
    <main style="font-family:Segoe UI,Arial,sans-serif;max-width:760px;margin:64px auto;padding:24px;color:#1d2a3a">
      <div style="border:1px solid #e0a7a7;background:#fff4f4;border-radius:12px;padding:22px">
        <h1 style="font-size:22px;margin:0 0 12px">Não foi possível iniciar o protótipo</h1>
        <p style="line-height:1.5">O navegador encontrou um erro durante a inicialização.</p>
        <pre style="white-space:pre-wrap;background:#fff;border:1px solid #ead2d2;border-radius:8px;padding:12px">${message}</pre>
        <p style="line-height:1.5">Pare o servidor com <strong>Ctrl + C</strong>, execute <strong>npm install</strong> novamente e depois <strong>npm start</strong>.</p>
      </div>
    </main>`;
});
