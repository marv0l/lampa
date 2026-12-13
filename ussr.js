(function () {
    'use strict';

    function startPlugin() {
        var tmdb = Lampa.Api.sources.tmdb;
        if (!tmdb || !tmdb.main) return;

        var origMain = tmdb.main;

        tmdb.main = function (params, oncomplite, onerror) {
            origMain.call(tmdb, params, function (data) {
                var customRows = [];
                var loaded = 0;

                function finish() {
                    loaded++;
                    if (loaded === 2) {
                        var valid = customRows.filter(function (r) {
                            return r && r.results && r.results.length;
                        });
                        if (Array.isArray(data)) {
                            data = valid.concat(data);
                        }
                        oncomplite(data);
                    }
                }

                // Row 1: USSR Movies (pre-1991)
                tmdb.get('discover/movie', {
                    with_origin_country: 'SU',
                    'primary_release_date.lte': '1991-12-31',
                    sort_by: 'vote_count.desc',
                    page: 1
                }, function (json) {
                    json.title = 'Советские фильмы (СССР)';
                    json.source = 'tmdb';
                    json.url = 'discover/movie?with_origin_country=SU&primary_release_date.lte=1991-12-31&sort_by=vote_count.desc';
                    customRows[0] = json;
                    finish();
                }, function () {
                    finish();
                });

                // Row 2: USSR Series (pre-1991)
                tmdb.get('discover/tv', {
                    with_origin_country: 'SU',
                    'first_air_date.lte': '1991-12-31',
                    sort_by: 'vote_count.desc',
                    page: 1
                }, function (json) {
                    json.title = 'Советские сериалы (СССР)';
                    json.source = 'tmdb';
                    json.url = 'discover/tv?with_origin_country=SU&first_air_date.lte=1991-12-31&sort_by=vote_count.desc';
                    customRows[1] = json;
                    finish();
                }, function () {
                    finish();
                });
            }, onerror);
        };
    }

    if (window.appready) startPlugin();
    else Lampa.Listener.follow('app', function (e) {
        if (e.type == 'ready') startPlugin();
    });
})();
