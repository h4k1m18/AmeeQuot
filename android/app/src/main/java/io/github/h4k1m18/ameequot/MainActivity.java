package io.github.h4k1m18.ameequot;

import android.os.Bundle;
import android.os.Handler;
import android.os.Looper;
import android.view.View;
import android.widget.ImageView;
import androidx.browser.trusted.TrustedWebActivityDisplayMode;
import com.google.androidbrowserhelper.trusted.LauncherActivity;

/** Tunjuk logo AmeeKitchen sekejap, kemudian buka app dalam fullscreen penuh. */
public class MainActivity extends LauncherActivity {
  private static final long SPLASH_MS = 1500;
  private static final int SHORT_EDGES = 1; // guna juga kawasan lubang kamera
  private final Handler handler = new Handler(Looper.getMainLooper());

  @Override protected void onCreate(Bundle state) {
    super.onCreate(state);
    if (isFinishing()) return;
    getWindow().getDecorView().setSystemUiVisibility(View.SYSTEM_UI_FLAG_IMMERSIVE_STICKY
        | View.SYSTEM_UI_FLAG_FULLSCREEN | View.SYSTEM_UI_FLAG_HIDE_NAVIGATION
        | View.SYSTEM_UI_FLAG_LAYOUT_STABLE | View.SYSTEM_UI_FLAG_LAYOUT_FULLSCREEN
        | View.SYSTEM_UI_FLAG_LAYOUT_HIDE_NAVIGATION);
    ImageView v = new ImageView(this);
    v.setImageResource(R.drawable.splash);
    v.setScaleType(ImageView.ScaleType.CENTER);
    v.setBackgroundColor(getResources().getColor(R.color.latar));
    setContentView(v);
    handler.postDelayed(this::launchTwa, SPLASH_MS);
  }

  @Override protected boolean shouldLaunchImmediately() { return false; }

  @Override protected TrustedWebActivityDisplayMode getDisplayMode() {
    return new TrustedWebActivityDisplayMode.ImmersiveMode(true, SHORT_EDGES);
  }

  @Override protected void onDestroy() {
    handler.removeCallbacksAndMessages(null);
    super.onDestroy();
  }
}
