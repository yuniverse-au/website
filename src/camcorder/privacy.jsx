import { useEffect, useState } from "react";
import BlobCursorDither from "../BlobCursorDither";
import YuniverseLogoHeader from "../YuniverseLogoHeader";
import "../remindyu/Privacy.css";

export default function CamcorderPrivacy() {
  const [isMobile] = useState(/iPhone|iPad|iPod|Android/i.test(navigator.userAgent));
  const [blobScale, setBlobScale] = useState(1);

  useEffect(() => {
    const updateScale = () => {
      const height = window.innerHeight;
      const minHeight = 600;
      const maxHeight = 2160;
      const minScale = 0.2;
      const maxScale = 1.0;

      if (height <= minHeight) {
        setBlobScale(minScale);
      } else if (height >= maxHeight) {
        setBlobScale(maxScale);
      } else {
        const scale = minScale + ((height - minHeight) / (maxHeight - minHeight)) * (maxScale - minScale);
        setBlobScale(scale);
      }
    };

    updateScale();
    window.addEventListener("resize", updateScale);
    return () => window.removeEventListener("resize", updateScale);
  }, []);

  const baseSizes = isMobile ? [900, 675, 450, 270] : [800, 550, 400, 280, 120];
  const scaledSizes = baseSizes.map(size => Math.round(size * blobScale));

  useEffect(() => {
    document.title = "Privacy Policy - Camcorder";
    window.scrollTo(0, 0);

    const root = document.getElementById("root");
    const body = document.body;
    const html = document.documentElement;

    if (root) root.style.overflow = "visible";
    if (body) body.style.overflow = "visible";
    if (html) html.style.overflow = "visible";

    return () => {
      document.title = "The Yuniverse";
      if (root) root.style.overflow = "";
      if (body) body.style.overflow = "";
      if (html) html.style.overflow = "";
    };
  }, []);

  return (
    <div className="privacy-container">
      <BlobCursorDither
        trailCount={isMobile ? 4 : 5}
        sizes={scaledSizes}
        opacities={isMobile ? [1, 0.85, 0.5, 0.35] : [1, 0.9, 0.55, 0.4, 0.3]}
        threshold={0.28}
        color="#000000"
        logoMagnetism={true}
        logoMagnetismSelector=".yuniverse-logo-header"
        hashColor="#000000"
        pixelSize={2}
        whiteCutoff={0.7}
        thresholdShift={-0.4}
        mode="normal"
        zIndex={1}
      />

      <YuniverseLogoHeader />

      <div className="privacy-content">
        <h1 className="privacy-title">Privacy Policy for Camcorder (Android)</h1>
        <div className="privacy-section">
          <div className="privacy-permission-block" style={{ marginBottom: "1.2em" }}>
            <div className="privacy-permission-title"><strong>Effective date</strong></div>
            <div className="privacy-permission-desc">3 December 2026</div>
          </div>
          <div className="privacy-permission-block" style={{ marginBottom: "1.2em" }}>
            <div className="privacy-permission-title"><strong>Developer</strong></div>
            <div className="privacy-permission-desc">Yuniverse Australia</div>
          </div>
          <div className="privacy-permission-block">
            <div className="privacy-permission-title"><strong>Contact</strong></div>
            <div className="privacy-permission-desc"><a href="mailto:privacy@yuniverse.au">privacy@yuniverse.au</a></div>
          </div>
        </div>

        <div className="privacy-section">
          <h2>1. Summary</h2>
          <p>Camcorder records video onto virtual tapes stored on your phone. We do not run any servers for the app, and we do not collect, receive, sell or share your personal information. The app has no accounts, no advertising, no analytics and no crash reporting, and it does not send anything to us over the internet.</p>
          <p>The only times information leaves your phone are when you choose to:</p>
          <ul>
            <li>hand a tape to another phone,</li>
            <li>join or sync a group with other phones, or</li>
            <li>export or share a video with another app.</li>
          </ul>
          <p>This policy explains what the app stores on your phone, what it sends to other phones when you use those features, and the choices you have.</p>
        </div>

        <div className="privacy-section">
          <h2>2. What the app stores on your phone</h2>
          <p>Everything below is kept in the app's private storage on your phone. Other apps cannot read it, and none of it is sent to us.</p>
          <ul>
            <li><strong>Your recordings:</strong> the video and audio you record, kept on your tapes.</li>
            <li><strong>Recording data:</strong> for each clip, motion-sensor (gyroscope) readings and camera settings such as exposure, sensitivity and colour balance. The app uses these to create the camcorder look.</li>
            <li><strong>Tape details:</strong> each tape's label, creation date, length and similar details.</li>
            <li><strong>Your profile:</strong> a display name you choose and a random identifier the app creates for you. The identifier is not linked to your name, your Google account or your phone number.</li>
            <li><strong>Groups:</strong> if you use groups, the group's name, the display names of its members, and a log of tape handovers with their times and the phone models involved.</li>
            <li><strong>App settings,</strong> such as your recording and playback preferences.</li>
          </ul>
          <p>The app does not record your location, and does not add location data to your videos. Video files may contain the date and time they were created, as most video files do.</p>
        </div>

        <div className="privacy-section">
          <h2>3. Permissions</h2>
          <ul>
            <li><strong>Camera and microphone:</strong> to record video and sound. Recording only happens when you press record.</li>
            <li><strong>Bluetooth, Wi-Fi and "nearby devices":</strong> to find and connect to other phones when you hand over a tape or use groups.</li>
            <li><strong>Location (Android 12 and earlier only):</strong> older versions of Android require this permission to scan for nearby phones over Bluetooth and Wi-Fi. The app never reads or stores your location.</li>
            <li><strong>Notifications:</strong> to show progress for handovers and exports, and group reminders.</li>
            <li><strong>Internet and network access:</strong> used only for direct connections between phones on your local network. The app does not use the internet.</li>
            <li><strong>Foreground service and keeping the phone awake:</strong> so handovers and exports can finish with the screen off.</li>
            <li><strong>Vibration:</strong> for button feedback.</li>
          </ul>
        </div>

        <div className="privacy-section">
          <h2>4. Handing over tapes and using groups</h2>
          <p>When you hand a tape to another phone, the app sends it directly to that phone. It does not pass through our servers. The other phone receives:</p>
          <ul>
            <li>the tape's recordings (video and audio) and their recording data (section 2),</li>
            <li>the tape's details and effect settings,</li>
            <li>your phone's model name (for example "Pixel 10 Pro"), and</li>
            <li>if the tape belongs to a group, the group's details: its name, members' display names and random identifiers, and its handover log.</li>
          </ul>
          <p>When you join or sync a group, the app shares your display name, your random identifier and your phone's model name with the other members' phones.</p>
          <p>While you are pairing, syncing, or in a group with the app open, the app sends short Bluetooth and local-network signals so nearby members' phones can find each other. These signals do not include your name or your phone's Bluetooth name.</p>
          <p>To connect, the app uses whichever of these works best: your local Wi-Fi network, Wi-Fi Direct, Wi-Fi Aware, Bluetooth, or Google's Nearby Connections service (part of Google Play services).</p>
          <p><strong>Security of transfers:</strong> every one of these connections is encrypted. On local Wi-Fi and Bluetooth, the app encrypts the connection itself with fresh keys for each connection, and only a phone that has scanned your pairing code (or, for group sync, a member of the group) can connect. Wi-Fi Aware, Wi-Fi Direct and Nearby Connections are encrypted by Android and Google Play services.</p>
          <p>Once a tape or group information is on another person's phone, it is under their control. We cannot delete it from their phone. Deleting a tape on your phone does not delete copies you have already handed over.</p>
        </div>

        <div className="privacy-section">
          <h2>5. Exporting and sharing</h2>
          <p>When you export a video, the app creates a video file and opens your phone's share menu. The app you choose (for example a messaging app, email or cloud storage) receives the video, and that app's own privacy policy then applies.</p>
        </div>

        <div className="privacy-section">
          <h2>6. Google Play services</h2>
          <p>The app uses Google Play services for the Nearby Connections feature, to connect to other phones. Google Play services is provided by Google and runs under Google's own terms and privacy policy, which may include Google collecting diagnostic information: <a href="https://policies.google.com/privacy" target="_blank" rel="noopener noreferrer">policies.google.com/privacy</a></p>
          <p>Google Play also processes information when you download and update the app, under Google's own privacy policy.</p>
        </div>

        <div className="privacy-section">
          <h2>7. Backups</h2>
          <p>The app excludes all of its data from Android backups. Your tapes, display name, groups and settings are not backed up to Google Drive or any other cloud service, and are not copied to a new phone when you set one up. They stay only on the phone where you created or received them.</p>
          <p>This also means that if you lose your phone, reset it or uninstall the app, your tapes cannot be restored. Export any recordings you want to keep.</p>
        </div>

        <div className="privacy-section">
          <h2>8. Keeping and deleting your information</h2>
          <p>Your information stays on your phone until you delete it:</p>
          <ul>
            <li>"Throw out" a tape to delete it and its recordings.</li>
            <li>Clear the app's storage in your phone's settings, or uninstall the app, to delete everything, including your display name, identifier, groups and tapes.</li>
          </ul>
          <p>We do not hold any of your information, so there is nothing for us to delete. To remove a copy someone else holds, such as a tape you handed over, you will need to ask them.</p>
        </div>

        <div className="privacy-section">
          <h2>9. Children</h2>
          <p>The app is not directed at children, and we do not knowingly collect information from children. As the app does not send information to us, we do not hold information about anyone, including children.</p>
        </div>

        <div className="privacy-section">
          <h2>10. Changes to this policy</h2>
          <p>If we change this policy, we will post the new version at the address above and update the effective date. If a change affects what the app does with your information, we will also mention it in the app's release notes.</p>
        </div>

        <div className="privacy-section">
          <h2>11. Contact</h2>
          <p>For any questions or concerns about privacy, email <a href="mailto:privacy@yuniverse.au">privacy@yuniverse.au</a>.</p>
          <p>If you are in Australia and are not satisfied with our response, you can contact the Office of the Australian Information Commissioner (<a href="https://www.oaic.gov.au" target="_blank" rel="noopener noreferrer">www.oaic.gov.au</a>).</p>
        </div>

        <footer className="privacy-footer">
          <p>© 2026 Yuniverse Australia. All rights reserved.</p>
        </footer>
      </div>
    </div>
  );
}
