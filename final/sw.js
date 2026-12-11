/* Network-first service worker: always fresh when online, still works offline (e.g. on the MTR),
   and keeps serving the saved copy if the site itself goes away (404 after the repo turns private). */
// Cache storage is shared with the midterm site on the same origin: only ever delete this site's own old caches.
const OWN = 'isom3180-final-';
const CACHE = 'isom3180-final-mxj9pa6y';
const ASSETS = [
 "./",
 "index.html",
 "assets/style.css",
 "assets/app.js",
 "assets/diagrams.js",
 "assets/subnet.js",
 "assets/trainers.js",
 "assets/content.js",
 "manifest.webmanifest",
 "assets/icon-192.png",
 "assets/icon-512.png",
 "img/slides/M4s_arp.jpg",
 "img/slides/M4s_class_bits.jpg",
 "img/slides/M4s_class_net_bcast.jpg",
 "img/slides/M4s_default_gateway.jpg",
 "img/slides/M4s_dhcp.jpg",
 "img/slides/M4s_dns.jpg",
 "img/slides/M4s_nat.jpg",
 "img/slides/M4s_rip.jpg",
 "img/slides/M4s_routing_tables.jpg",
 "img/slides/M4_arp_cache_routing.jpg",
 "img/slides/M4_arp_example.jpg",
 "img/slides/M4_arp_simple.jpg",
 "img/slides/M4_broadcast_address.jpg",
 "img/slides/M4_classes.jpg",
 "img/slides/M4_classful_convention.jpg",
 "img/slides/M4_class_ranges.jpg",
 "img/slides/M4_connected_routes.jpg",
 "img/slides/M4_dhcp_config.jpg",
 "img/slides/M4_dhcp_process.jpg",
 "img/slides/M4_dns_hierarchy.jpg",
 "img/slides/M4_dns_need.jpg",
 "img/slides/M4_dns_request_reply.jpg",
 "img/slides/M4_dynamic_routing.jpg",
 "img/slides/M4_eigrp_bandwidth.jpg",
 "img/slides/M4_first_octet.jpg",
 "img/slides/M4_gateway_logic.jpg",
 "img/slides/M4_gateway_networks.jpg",
 "img/slides/M4_ip_32bit.jpg",
 "img/slides/M4_metric_hops.jpg",
 "img/slides/M4_multiple_routes.jpg",
 "img/slides/M4_nat.jpg",
 "img/slides/M4_network_address.jpg",
 "img/slides/M4_private_ranges.jpg",
 "img/slides/M4_rip_update.jpg",
 "img/slides/M4_routed_vs_routing.jpg",
 "img/slides/M4_router_vs_switch.jpg",
 "img/slides/M4_routing_datalink.jpg",
 "img/slides/M4_routing_ip_logic.jpg",
 "img/slides/M4_routing_tables.jpg",
 "img/slides/M4_routing_vs_switching.jpg",
 "img/slides/M4_static_ip.jpg",
 "img/slides/M5s_i_miss_you.jpg",
 "img/slides/M5s_ports_ip_mac.jpg",
 "img/slides/M5_apps_tcp.jpg",
 "img/slides/M5_apps_udp.jpg",
 "img/slides/M5_client_port80.jpg",
 "img/slides/M5_congestion.jpg",
 "img/slides/M5_connectionless.jpg",
 "img/slides/M5_flow_control.jpg",
 "img/slides/M5_handshake.jpg",
 "img/slides/M5_handshake_ports.jpg",
 "img/slides/M5_netstat.jpg",
 "img/slides/M5_ordered_delivery.jpg",
 "img/slides/M5_ports_apps.jpg",
 "img/slides/M5_port_to_app.jpg",
 "img/slides/M5_segmenting.jpg",
 "img/slides/M5_seq_ack.jpg",
 "img/slides/M5_sliding_window.jpg",
 "img/slides/M5_sliding_window2.jpg",
 "img/slides/M5_tcp_functions.jpg",
 "img/slides/M5_tcp_udp_props.jpg",
 "img/slides/M5_tcp_vs_udp.jpg",
 "img/slides/M5_udp_datagrams.jpg",
 "img/slides/M5_well_known_ports.jpg",
 "img/slides/M5_window_size.jpg",
 "img/slides/M6s_assign_diagram.jpg",
 "img/slides/M6s_mask_from_bits.jpg",
 "img/slides/M6s_q1.jpg",
 "img/slides/M6s_q2.jpg",
 "img/slides/M6s_q3_q4.jpg",
 "img/slides/M6s_table_borrow10.jpg",
 "img/slides/M6s_table_borrow3.jpg",
 "img/slides/M6s_table_borrow4.jpg",
 "img/slides/M6s_table_borrow6.jpg",
 "img/slides/M6_anding.jpg",
 "img/slides/M6_anding_example.jpg",
 "img/slides/M6_borrow1.jpg",
 "img/slides/M6_borrow_b_a.jpg",
 "img/slides/M6_borrow_c.jpg",
 "img/slides/M6_broadcast_types.jpg",
 "img/slides/M6_class_ab.jpg",
 "img/slides/M6_eight_subnets_a.jpg",
 "img/slides/M6_eight_subnets_b.jpg",
 "img/slides/M6_formulas.jpg",
 "img/slides/M6_four_subnets.jpg",
 "img/slides/M6_mask_classb.jpg",
 "img/slides/M6_mask_table.jpg",
 "img/slides/M6_net_subnet_host.jpg",
 "img/slides/M6_practice_bits.jpg",
 "img/slides/M6_requirements.jpg",
 "img/slides/M6_subnets_in_use.jpg",
 "img/slides/M6_subnet_allocation.jpg",
 "img/slides/M6_which_subnet.jpg",
 "img/review/q04.jpg",
 "img/review/q10.jpg",
 "img/review/q30.jpg",
 "img/review/q31.jpg",
 "img/review/q32.jpg",
 "img/review/q38.jpg",
 "img/review/q39.jpg",
 "img/review/q41.jpg",
 "img/review/q42.jpg",
 "img/review/q46.jpg",
 "img/review/q47.jpg"
];

self.addEventListener('install', (event) => {
  event.waitUntil(caches.open(CACHE).then((cache) => cache.addAll(ASSETS)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', (event) => {
  // only drop old caches once the new one is complete, so an offline copy always exists
  event.waitUntil(caches.open(CACHE).then((cache) => cache.keys()).then((have) => (have.length >= ASSETS.length
    ? caches.keys().then((keys) => Promise.all(keys.filter((k) => k.startsWith(OWN) && k !== CACHE).map((k) => caches.delete(k))))
    : null)).then(() => self.clients.claim()));
});

self.addEventListener('fetch', (event) => {
  if (event.request.method !== 'GET') return;
  const fromCache = () => caches.match(event.request).then((hit) => hit || caches.match('index.html'));
  event.respondWith(
    fetch(event.request)
      .then((response) => {
        if (!response.ok) return fromCache().then((hit) => hit || response); // never replace good copies with error pages
        const copy = response.clone();
        caches.open(CACHE).then((cache) => cache.put(event.request, copy));
        return response;
      })
      .catch(fromCache),
  );
});
