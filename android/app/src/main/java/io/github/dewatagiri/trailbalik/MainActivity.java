package io.github.dewatagiri.trailbalik;

import android.os.Bundle;
import androidx.activity.EdgeToEdge;
import com.getcapacitor.BridgeActivity;

public class MainActivity extends BridgeActivity {

    @Override
    protected void onCreate(Bundle savedInstanceState) {
        // Trail Balik's own small helper (asks for the notification permission). Must be registered before super.onCreate.
        registerPlugin(TBNativePlugin.class);
        super.onCreate(savedInstanceState);
        EdgeToEdge.enable(this);
    }
}
