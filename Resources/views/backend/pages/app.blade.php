@extends("vaahcms::backend.vaahtwo.layouts.backend")

@section('vaahcms_extend_backend_css')
    <!--CSS Support for Bulma & Buefy-->

    <!--CSS Support for OpenVue (vaahtwo)-->
    <!-- The canonical OpenVue stylesheet (with `.app-dark` dark mode) is already
         loaded by the shared vaahtwo backend layout head. The old standalone
         `build/vaahtwo.css` is a pre-vaahtwo build with hardcoded light values
         and no dark mode; loading it overrode the dark theme, so it is no longer
         linked. Only the module's own stylesheet is added here. -->
    <link href="{{vh_module_assets_url("Cms", "build/index.css")}}" rel="stylesheet" media="screen">

@endsection


@section('vaahcms_extend_backend_js')


    @if(env('MODULE_CMS_ENV') == 'develop')
        <script type="module" src="http://localhost:8367/main.js"></script>
    @else
        <script type="module" src="{{vh_module_assets_url("Cms", "build/index.js")}}"></script>
    @endif

@endsection

@section('content')

    <div class="primevue">
        <div id="appCms">


        </div>
    </div>

@endsection
