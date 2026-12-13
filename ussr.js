(function () {
    'use strict';

    function startPlugin() {
        // Row 1: Soviet Movies (pre-1991)
        Lampa.ContentRows.add({
            name: 'ussr_movies',
            title: 'Советские фильмы (СССР)',
            index: 1,
            screen: ['main'],
            call: function (params, screen) {
                return function (call) {
                    Lampa.Api.sources.tmdb.get('discover/movie', {
                        with_origin_country: 'SU',
                        'primary_release_date.lte': '1991-12-31',
                        sort_by: 'vote_count.desc',
                        page: params.page || 1
                    }, function (json) {
                        call(json);
                    }, function () {
                        call({ results: [] });
                    });
                };
            }
        });

        // Row 2: Soviet TV Series (pre-1991)
        Lampa.ContentRows.add({
            name: 'ussr_series',
            title: 'Советские сериалы (СССР)',
            index: 2,
            screen: ['main'],
            call: function (params, screen) {
                return function (call) {
                    Lampa.Api.sources.tmdb.get('discover/tv', {
                        with_origin_country: 'SU',
                        'first_air_date.lte': '1991-12-31',
                        sort_by: 'vote_count.desc',
                        page: params.page || 1
                    }, function (json) {
                        call(json);
                    }, function () {
                        call({ results: [] });
                    });
                };
            }
        });
    }

    if (window.appready) startPlugin();
    else Lampa.Listener.follow('app', function (e) {
        if (e.type == 'ready') startPlugin();
    });
})();
